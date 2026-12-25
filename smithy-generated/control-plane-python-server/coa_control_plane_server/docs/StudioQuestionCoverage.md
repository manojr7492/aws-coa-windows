# StudioQuestionCoverage

The namespace's competency questions by the verdict of their latest check on one draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**total** | **float** | Every question of the namespace. | 
**answerable** | **float** | Latest check on this draft: &#x60;answerable&#x60;. | 
**expressible** | **float** | Latest check on this draft: &#x60;expressible&#x60;. | 
**not_expressible** | **float** | Latest check on this draft: &#x60;not_expressible&#x60;. | 
**unchecked** | **float** | Not checked, or last checked on another proposal&#39;s draft. | 

## Example

```python
from coa_control_plane_server.models.studio_question_coverage import StudioQuestionCoverage

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQuestionCoverage from a JSON string
studio_question_coverage_instance = StudioQuestionCoverage.from_json(json)
# print the JSON string representation of the object
print(StudioQuestionCoverage.to_json())

# convert the object into a dict
studio_question_coverage_dict = studio_question_coverage_instance.to_dict()
# create an instance of StudioQuestionCoverage from a dict
studio_question_coverage_from_dict = StudioQuestionCoverage.from_dict(studio_question_coverage_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


