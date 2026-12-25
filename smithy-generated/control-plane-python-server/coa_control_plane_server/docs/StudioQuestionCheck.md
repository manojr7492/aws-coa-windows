# StudioQuestionCheck

The latest check of a competency question.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**proposal_id** | **str** | The proposal whose draft was checked. | 
**revision** | **float** | The revision checked. | 
**status** | [**StudioQuestionStatus**](StudioQuestionStatus.md) |  | 
**query** | **str** | The SPARQL query that answers the question; absent for &#x60;not_expressible&#x60;, and null when &#x60;withheld&#x60;. | [optional] 
**row_count** | **float** | Rows the query returned. | 
**truncated** | **bool** | True when the query matched more rows than a query returns (1,000), so &#x60;rowCount&#x60; is that cap. Absent otherwise. | [optional] 
**sample** | **List[List[StudioQueryCell]]** | The first rows (at most 5); empty when &#x60;withheld&#x60;, as they can echo the query&#39;s literals. | 
**explanation** | **str** | The assistant&#39;s explanation; null when &#x60;withheld&#x60;. | [optional] 
**change_set_id** | **str** | For &#x60;not_expressible&#x60;, the change set of this proposal that the check&#39;s turn proposed to make the question expressible, the latest one when it proposed several. Absent otherwise. | [optional] 
**checked_at** | **str** | When it was checked. | 
**withheld** | **bool** | True when the caller&#39;s grant declares &#x60;allowedMetrics&#x60; and the turn that checked it ran with the governed metrics shown, or before turns recorded it: &#x60;query&#x60;, &#x60;explanation&#x60; and &#x60;sample&#x60; may name them; the first two are null and &#x60;sample&#x60; is empty. Absent otherwise. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_question_check import StudioQuestionCheck

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQuestionCheck from a JSON string
studio_question_check_instance = StudioQuestionCheck.from_json(json)
# print the JSON string representation of the object
print(StudioQuestionCheck.to_json())

# convert the object into a dict
studio_question_check_dict = studio_question_check_instance.to_dict()
# create an instance of StudioQuestionCheck from a dict
studio_question_check_from_dict = StudioQuestionCheck.from_dict(studio_question_check_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


