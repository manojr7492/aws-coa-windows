# StudioSuggestedQuestion

A competency question the assistant suggested; saved only when the user adds it.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**text** | **str** | The question (1-1000 characters). | 
**expectation** | **str** | What a good answer looks like (at most 500 characters). | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_suggested_question import StudioSuggestedQuestion

# TODO update the JSON string below
json = "{}"
# create an instance of StudioSuggestedQuestion from a JSON string
studio_suggested_question_instance = StudioSuggestedQuestion.from_json(json)
# print the JSON string representation of the object
print(StudioSuggestedQuestion.to_json())

# convert the object into a dict
studio_suggested_question_dict = studio_suggested_question_instance.to_dict()
# create an instance of StudioSuggestedQuestion from a dict
studio_suggested_question_from_dict = StudioSuggestedQuestion.from_dict(studio_suggested_question_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


